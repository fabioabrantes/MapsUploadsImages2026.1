import { ActivityIndicator,View } from 'react-native';
import { styles } from './styles';


export function Load(){
  

  return (
    <View style={styles.container}>
      <ActivityIndicator 
        color='#5636d3'
        size="large"
      />
    </View>
  );
}
