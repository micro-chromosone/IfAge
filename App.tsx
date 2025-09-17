import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native';
import { StatusBar } from 'expo-status-bar';
export default function App() {
  const [Age, setAge] = useState("");
  const [step, setStep] = useState("Age");
  const [choice, setChoice] = useState("");
  const Movies = [ "Spud",  "Demon Slayer Mugen Train",  "The Batman",  "Waves", "Avengers Endgame",];

const handleCheckAge = () => {
  const ageNum = parseInt(Age);
  if (isNaN(ageNum)) {
    alert("Please enter a valid number for age.");
  } else if (ageNum < 18) {
    alert("Permission denied. You must be older than 18 years old.");
  } else if (ageNum < 21) {
    alert("You must be older than 21 years old");
  } else [setStep("Movies")];
};
const handleChoice = () => {
    const numChoice = parseInt(choice);

    if (isNaN(numChoice) || numChoice < 1 || numChoice > 5) {
      alert("Error Please enter a number between 1 and 5.");
    } else {
      alert(`Your Movie: ${Movies[numChoice - 1]}`);
    }
  };



  return (
    <View style={styles.container}>
      {step === "Age" ? (
        <>
          <Text style={styles.title}>Enter Your Age:</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={Age}
            onChangeText={setAge}
          />
          <Button title="Submit" onPress={handleCheckAge} />
        </>
      ) : (
        <>
          <Text style={styles.title}>Choose a Movie (1–5):</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={choice}
            onChangeText={setChoice}
          />
          <Button title="Confirm" onPress={handleChoice} />
        </>
      )}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 10,
    width: '80%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
});
