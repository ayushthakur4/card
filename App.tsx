import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,

} from 'react-native';
import Flatcard from '../card/android/components/FlatCards';

function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.box}>
          <Text style={styles.text}>Hello React Native this is my learning process 👋</Text>
          <Flatcard></Flatcard>
       </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  box: {
    padding: 20,
    margin: 20,
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
  },
});
