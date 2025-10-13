// src/pages/Transactions/Transactions.jsx
import React, { useEffect, useState } from 'react';
import { auth, db } from '../../services/firebase';
import { collection, query, where, orderBy, getDocs, doc, getDoc } from 'firebase/firestore';
import TransactionFilters from './TransactionFilters';
import TransactionCard from './TransactionCard';
import { LoadingState, EmptyState, NoUserState } from './TransactionStates';
import { transactionStyles } from './styles';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const user = auth.currentUser;

  useEffect(() => {
    const fetchTransactions = async () => {
      if (!user) return;

      try {
        // Fetch transactions where user is buyer
        const buyerQuery = query(
          collection(db, 'transactions'),
          where('buyerId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );

        // Fetch transactions where user is seller
        const sellerQuery = query(
          collection(db, 'transactions'),
          where('sellerId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );

        const [buyerSnapshot, sellerSnapshot] = await Promise.all([
          getDocs(buyerQuery),
          getDocs(sellerQuery)
        ]);

        const buyerTransactions = await Promise.all(
          buyerSnapshot.docs.map(async (docSnap) => {
            const data = docSnap.data();
            const sellerDoc = await getDoc(doc(db, 'users', data.sellerId));
            return {
              id: docSnap.id,
              ...data,
              type: 'purchase',
              otherUser: sellerDoc.exists() ? sellerDoc.data() : null,
              totalAmount: data.amount || 0
            };
          })
        );

        const sellerTransactions = await Promise.all(
          sellerSnapshot.docs.map(async (docSnap) => {
            const data = docSnap.data();
            const buyerDoc = await getDoc(doc(db, 'users', data.buyerId));
            return {
              id: docSnap.id,
              ...data,
              type: 'sale',
              otherUser: buyerDoc.exists() ? buyerDoc.data() : null,
              totalAmount: data.sellerAmount || 0
            };
          })
        );

        const allTransactions = [...buyerTransactions, ...sellerTransactions]
          .sort((a, b) => b.createdAt?.toDate() - a.createdAt?.toDate());

        setTransactions(allTransactions);
      } catch (error) {
        console.error('Error fetching transactions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [user]);

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    return timestamp.toDate().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredTransactions = transactions.filter(transaction => {
    if (filter === 'purchases') return transaction.type === 'purchase';
    if (filter === 'sales') return transaction.type === 'sale';
    return true;
  });

  if (!user) {
    return <NoUserState />;
  }

  return (
    <div style={transactionStyles.container}>
      <div style={transactionStyles.header}>
        <div style={transactionStyles.headerContent}>
          <h1 style={transactionStyles.title}>
            📊 Transaction History
          </h1>
          <p style={transactionStyles.subtitle}>
            View your purchase and sales history on RedBird Market
          </p>
        </div>
      </div>

      <TransactionFilters filter={filter} setFilter={setFilter} />

      {loading ? (
        <LoadingState />
      ) : filteredTransactions.length === 0 ? (
        <EmptyState filter={filter} />
      ) : (
        <div style={transactionStyles.transactionsList}>
          {filteredTransactions.map((transaction) => (
            <TransactionCard 
              key={transaction.id}
              transaction={transaction}
              formatDate={formatDate}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Transactions;