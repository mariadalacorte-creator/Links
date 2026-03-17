import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import {styles} from './css/style';
import {Link} from 'expo-router';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>pagina inicial</Text>
      <Link style={styles.btn} href="/dashboard">dashboard</Link>
      <StatusBar style="auto" />
    </View>
  );
}