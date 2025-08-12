import { View, Text ,Button} from 'react-native'
import React from 'react'
import {router} from 'expo-router';

const SignUp = () => {
  return (
    <View>
      <Text>Sign Up</Text>
      <Button title="Sign In" onPress={() => router.push("/signIn")} />
    </View>
  )
}

export default SignUp