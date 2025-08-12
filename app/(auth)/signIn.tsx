import { View, Text , Button } from 'react-native'
import React from 'react'
import { router } from 'expo-router';

const signIn = () => {
  return (
    <View>
      <Text>signIn</Text>
      <Button title="Sign UP" onPress={() => router.push("/signUp")} />
    </View>
  );
}

export default signIn