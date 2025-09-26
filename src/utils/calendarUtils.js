import { gapi } from "gapi-script";

const CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID;
const API_KEY = process.env.REACT_APP_GOOGLE_API_KEY;
const SCOPES = "https://www.googleapis.com/auth/calendar.events";

export function initGoogleClient() {
  return new Promise((resolve, reject) => {
    gapi.load("client:auth2", () => {
      gapi.client
        .init({
          apiKey: API_KEY,
          clientId: CLIENT_ID,
          discoveryDocs: [
            "https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest",
          ],
          scope: SCOPES,
        })
        .then(() => {
          resolve();
        })
        .catch(reject);
    });
  });
}

export async function addEvent({ summary, location, start, end }) {
  const authInstance = gapi.auth2.getAuthInstance();

  // Force user login if not signed in
  if (!authInstance.isSignedIn.get()) {
    await authInstance.signIn();
  }

  const event = {
    summary,
    location,
    start: { dateTime: start, timeZone: "America/Chicago" },
    end: { dateTime: end, timeZone: "America/Chicago" },
  };

  const response = await gapi.client.calendar.events.insert({
    calendarId: "primary",
    resource: event,
  });

  return response.result;
}
