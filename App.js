// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.js to start working on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });

import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function App() {
  // ---- personalize these three lines ----
  const name = "Charley Corneil";
  const tagline = "Student at IU Indianapolis | Senior | 21";
  // const photo = require('./assets/profile.jpg'); // use this if you add a local photo
  const photo = require("./assets/me.png");
  // or keep this remote placeholder

  const facts = [
    "I lift weights and love hiking ⛰️",
    "Best concert - The Grateful Dead ⚡️",
    "My favorite Color is Green 🐸",
  ];

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Image
          source={photo}
          style={styles.avatar}
          accessibilityLabel="Profile photo"
        />
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.tagline}>{tagline}</Text>

        <View style={styles.facts}>
          {facts.map((line, i) => (
            <Text key={i} style={styles.fact}>
              ♥︎ {line}
            </Text>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#4A5D23",
    justifyContent: "center", // centers vertically
    alignItems: "center", // centers horizontally
  },
  card: {
    backgroundColor: "#708238",
    borderRadius: 16, // rounded corners
    padding: 20, // padding
    margin: 12, // margin
    width: 320,
    alignItems: "center",
    // subtle cross-platform shadow
    elevation: 5, // Android
    shadowColor: "#000", // iOS
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  avatar: {
    width: 180,
    height: 180,
    borderRadius: 80, // circle
    marginBottom: 16,
  },
  name: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 6,
    color: "#EBDDBA",
  },
  tagline: {
    fontSize: 16,
    color: "#EBDDBA",
    textAlign: "center",
    marginBottom: 14,
  },
  facts: {
    alignSelf: "stretch",
    gap: 4,
  },
  fact: {
    fontSize: 16,
    color: "#2F3A4A",
    color: "#EBDDBA",

    fontWeight: "500",
  },
});
