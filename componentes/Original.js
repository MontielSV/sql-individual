import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView
} from 'react-native';

const MAX_ATTEMPTS = 5;

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('');

export default function Original() {

  const [rocketName, setRocketName] = useState('');
  const [rocketImage, setRocketImage] = useState('');

  const [guessedLetters, setGuessedLetters] = useState([]);

  const [wrongGuesses, setWrongGuesses] = useState(0);

  const [gameOver, setGameOver] = useState(false);

  const [gameWon, setGameWon] = useState(false);

  const [loading, setLoading] = useState(true);

  const rockets = [
    {
      name: 'FALCON 1',
      image:
        'https://imgur.com/DaCfMsj.jpg'
    },
    {
      name: 'FALCON 9',
      image:
        'https://imgur.com/azYafd8.jpg'
    },
    {
      name: 'FALCON HEAVY',
      image:
        'https://imgur.com/BrW201S.jpg'
    },
    {
      name: 'STARSHIP',
      image:
        'https://imgur.com/9BmV3nL.jpg'
    }
  ];

  useEffect(() => {

    startGame();

  }, []);

  const startGame = () => {

    const randomRocket =
      rockets[Math.floor(Math.random() * rockets.length)];

    setRocketName(randomRocket.name);

    setRocketImage(randomRocket.image);

    setGuessedLetters([]);

    setWrongGuesses(0);

    setGameOver(false);

    setGameWon(false);

    setLoading(false);
  };

  const handleLetterClick = (letter) => {

    if (
      guessedLetters.includes(letter) ||
      gameOver ||
      gameWon
    ) {
      return;
    }

    const updatedGuessed = [
      ...guessedLetters,
      letter
    ];

    setGuessedLetters(updatedGuessed);

    if (!rocketName.includes(letter)) {

      const errors = wrongGuesses + 1;

      setWrongGuesses(errors);

      if (errors >= MAX_ATTEMPTS) {

        setGameOver(true);
      }

    } else {

      const allCorrect = rocketName
        .split('')
        .every(
          (l) =>
            l === ' ' ||
            updatedGuessed.includes(l)
        );

      if (allCorrect) {

        setGameWon(true);
      }
    }
  };

  const renderWord = () =>

    rocketName.split('').map((letter, index) => (

      <Text key={index} style={styles.letter}>

        {
          guessedLetters.includes(letter) ||
          gameOver ||
          gameWon ||
          letter === ' '
            ? letter
            : '_'
        }

      </Text>
    ));

  if (loading) {

    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (

    <ScrollView
      contentContainerStyle={styles.container}
    >

      <Text style={styles.title}>
        🚀 Adivina el Cohete
      </Text>

      <Image
        source={{ uri: rocketImage }}
        style={styles.image}
      />

      <View style={styles.wordContainer}>
        {renderWord()}
      </View>

      <View style={styles.keyboard}>

        {ALPHABET.map((letter) => (

          <TouchableOpacity
            key={letter}
            style={[
              styles.key,
              guessedLetters.includes(letter) &&
                styles.disabled
            ]}
            disabled={
              guessedLetters.includes(letter)
            }
            onPress={() =>
              handleLetterClick(letter)
            }
          >

            <Text>{letter}</Text>

          </TouchableOpacity>

        ))}

      </View>

      <Text style={styles.attempts}>
        Intentos fallidos:
        {wrongGuesses} / {MAX_ATTEMPTS}
      </Text>

      {gameOver && (

        <Text style={styles.lost}>
          ❌ Perdiste. Era {rocketName}
        </Text>

      )}

      {gameWon && (

        <Text style={styles.won}>
          🎉 ¡Ganaste!
        </Text>

      )}

      {(gameOver || gameWon) && (

        <TouchableOpacity
          style={styles.button}
          onPress={startGame}
        >

          <Text style={styles.buttonText}>
            Jugar otra vez
          </Text>

        </TouchableOpacity>

      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    padding: 20,
    alignItems: 'center',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  image: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
    marginBottom: 20,
  },

  wordContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 20,
  },

  letter: {
    fontSize: 28,
    marginHorizontal: 4,
  },

  keyboard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  key: {
    backgroundColor: '#ddd',
    padding: 10,
    margin: 4,
    borderRadius: 5,
    width: 40,
    alignItems: 'center',
  },

  disabled: {
    backgroundColor: '#aaa',
  },

  attempts: {
    marginTop: 20,
    fontSize: 18,
  },

  lost: {
    color: 'red',
    fontSize: 20,
    marginTop: 15,
  },

  won: {
    color: 'green',
    fontSize: 20,
    marginTop: 15,
  },

  button: {
    marginTop: 20,
    backgroundColor: '#000',
    padding: 12,
    borderRadius: 8,
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },

});