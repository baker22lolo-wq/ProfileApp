import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function App() {
return (
<SafeAreaView>
<View style = {styles.container} >
<Text style = {styles.cardContainer}> My Profile App</Text>
</View>
</SafeAreaView>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff4f',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContainer: {
    padding: 50,
  },
});
