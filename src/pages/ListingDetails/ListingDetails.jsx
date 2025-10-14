// ListingDetails.jsx
// Main component for displaying listing details

import React from 'react';
import { styles } from './styles';
import useListingDetails from './useListingDetails';
import LoadingState from './LoadingState';
import NotFoundState from './NotFoundState';
import ImageGallery from './ImageGallery';
import ListingInfo from './ListingInfo';
import SellerInfo from './SellerInfo';
import ActionButtons from './ActionButtons';
import SoldBanner from './SoldBanner';
import RecommendationsSection from './RecommendationsSection';
import DebugInfo from '../../components/DebugInfo';

const ListingDetails = () => {
  const {
    listing,
    seller,
    loading,
    imgIndex,
    user,
    isOwner,
    showPrev,
    showNext,
    selectImage,
    handleMessageSeller
  } = useListingDetails();

  if (loading) {
    return <LoadingState />;
  }

  if (!listing) {
    return <NotFoundState />;
  }

  return (
    <div style={styles.container}>
      <DebugInfo listing={listing} isOwner={isOwner} user={user} />
      <div style={styles.contentLayout}>
        {/* Image gallery on the left */}
        <ImageGallery
          images={listing.images}
          imgIndex={imgIndex}
          onPrevious={showPrev}
          onNext={showNext}
          onSelectImage={selectImage}
        />

        {/* Listing info and actions on the right */}
        <div style={styles.infoSection}>
          <ListingInfo listing={listing} />
          
          <SellerInfo seller={seller} />
          
          {/* Only show actions if user is logged in and not the seller */}
          {user && (
            <ActionButtons
              listing={listing}
              seller={seller}
              onMessageSeller={handleMessageSeller}
              isOwner={isOwner}
            />
          )}
          
          <SoldBanner listing={listing} />
        </div>
      </div>

      {/* Recommendations section */}
      <RecommendationsSection />
    </div>
  );
};

export default ListingDetails;