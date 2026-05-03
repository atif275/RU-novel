import { initializeApp } from "firebase/app";
import { getStorage, ref, listAll, getDownloadURL } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyD-0Z-jcIsofFIXCuHY0uCj2tyNKpdkG4Y",
  authDomain: "fyp1-c9c7c.firebaseapp.com",
  projectId: "fyp1-c9c7c",
  storageBucket: "fyp1-c9c7c.firebasestorage.app",
  messagingSenderId: "825168200232",
  appId: "1:825168200232:web:23ab85b395ac242d922b1d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Storage
const storage = getStorage(app);

// Root folder reference
const storageRef = ref(storage, "images");

async function checkImages() {
  try {
    const result = await listAll(storageRef);

    console.log("Folders found:");
    result.prefixes.forEach((folderRef) => {
      console.log("Folder:", folderRef.fullPath);
    });

    console.log("Files found:");

    if (result.items.length === 0 && result.prefixes.length === 0) {
      console.log("No files or folders found in Firebase Storage.");
      return;
    }

    for (const itemRef of result.items) {
      console.log("File:", itemRef.fullPath);

      const url = await getDownloadURL(itemRef);
      console.log("Download URL:", url);

      if (
        itemRef.name.endsWith(".jpg") ||
        itemRef.name.endsWith(".jpeg") ||
        itemRef.name.endsWith(".png") ||
        itemRef.name.endsWith(".webp")
      ) {
        console.log("This is an image.");
      } else {
        console.log("This is not an image.");
      }

      console.log("--------------------");
    }
  } catch (error) {
    console.error("Error checking Firebase Storage:", error.message);
  }
}

checkImages();