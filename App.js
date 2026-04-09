import { View, StyleSheet } from 'react-native';
import Saludo from './components/Saludo';

export default function App() {
  return (
    <View style={styles.container}>
      <Saludo nombre="Dani" />
      <Saludo nombre="Maris" />
      <Saludo nombre="Denia" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
});