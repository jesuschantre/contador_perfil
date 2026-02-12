import FAB from '@/components/FAB';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function CounterScreen() {

  const [count, setCount] = useState(10);

  return (
    <View style={styles.container}>

      <Text
        style={[
          styles.counterText,
          { color: count > 20 ? 'red' : 'black' }
        ]}
      >
        {count}
      </Text>

      {/* Botón +1 */}
      <FAB
        label="+1"
        position="right"
        onPress={() => setCount(prev => prev + 1)}
        onLongPress={() => setCount(0)}
      />

      {/* Botón -1 */}
      <FAB
        label="-1"
        position="left"
        onPress={() => setCount(prev => (prev > 0 ? prev - 1 : 0))}
      />

      {/* Reset con long press también ya existe arriba */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: {
    fontSize: 120,
    fontWeight: '100',
  },
});
