import * as functions from "firebase-functions/v1";
import * as admin from "firebase-admin";

admin.initializeApp();

/**
 * Triggered when a new user is created in Firebase Auth.
 * Adds a corresponding user document to Firestore.
 */
export const newUserSignup = functions.auth.user().onCreate(async (user: functions.auth.UserRecord) => {
    const { uid, email, displayName, photoURL } = user;

    const userDoc = {
        uid,
        email: email || null,
        displayName: displayName || null,
        photoURL: photoURL || null,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        role: "Unknown",
    };

    try {
        await admin.firestore().collection("users").doc(uid).set(userDoc, { merge: true });
        console.log(`Successfully created user document for UID: ${uid}`);
    } catch (error) {
        console.error(`Error creating user document for UID: ${uid}`, error);
    }
});
