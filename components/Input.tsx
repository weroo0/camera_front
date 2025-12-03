import { View, Text, TextInput } from 'react-native'
import React from 'react'

export default function Input(placeholder: string) {

  return (
    <View>
      <TextInput placeholder={placeholder}/>
    </View>
  )
}  