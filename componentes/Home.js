import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet
} from 'react-native';

export default function Home() {

  const [rockets, setRockets] = useState([]);

  useEffect(() => {

    const obtenerRockets = async () => {

      try {

        const response = await fetch(
          'https://api.spacexdata.com/v4/rockets'
        );

        const data = await response.json();

        setRockets(data);

      } catch (error) {

        console.log(error);

      }

    };

    obtenerRockets();

  }, []);

  return (

    <ScrollView style={styles.container}>

      <Text style={styles.title}>
        🚀 Cohetes de SpaceX
      </Text>

      {rockets.map((rocket) => (

        <View
          key={rocket.id}
          style={styles.card}
        >

          <Text style={styles.name}>
            {rocket.name}
          </Text>

          <Image
            source={{
              uri: rocket.flickr_images[0]
            }}
            style={styles.image}
          />

          <Text style={styles.text}>
            Empresa: {rocket.company}
          </Text>

          <Text style={styles.text}>
            País: {rocket.country}
          </Text>

          <Text style={styles.text}>
            Primera vez:
            {' '}
            {rocket.first_flight}
          </Text>

          <Text style={styles.text}>
            Costo lanzamiento:
            {' '}
            ${rocket.cost_per_launch}
          </Text>

          <Text style={styles.text}>
            Etapas:
            {' '}
            {rocket.stages}
          </Text>

          <Text style={styles.text}>
            Activo:
            {' '}
            {rocket.active ? 'Sí' : 'No'}
          </Text>

          <Text style={styles.description}>
            {rocket.description}
          </Text>

        </View>

      ))}

    </ScrollView>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },

  card: {
    backgroundColor: '#f1f1f1',
    marginBottom: 20,
    borderRadius: 15,
    padding: 15,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },

  image: {
    width: '100%',
    height: 220,
    resizeMode: 'contain',
    marginBottom: 10,
  },

  text: {
    fontSize: 16,
    marginBottom: 5,
  },

  description: {
    marginTop: 10,
    fontSize: 15,
    textAlign: 'justify',
  },

});