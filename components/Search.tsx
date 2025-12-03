import { View } from 'react-native'
import React, { useState } from 'react'
import { Avatar, Button, Card, Text, TextInput } from 'react-native-paper';

export default function Search() {

  const [search, setSearch] = useState('');
  
  return (
    <View>
      <TextInput label="Search" value={search} onChangeText={setSearch}/>

      <Card>
        <Card.Title title="Informacion del producto"/>
        <Card.Content>
          <Text variant="titleLarge">name</Text>
          <Text variant="titleLarge">marca</Text>
          <Text variant="titleLarge">proveedor</Text>
          <Text variant="titleLarge">precio venta</Text>
          <Text variant="titleLarge">precio compra</Text>
          <Text variant="titleLarge">stock</Text>
          <Text variant="titleLarge">fecha de compra</Text>
          <Text variant="titleLarge">fecha de caducidad</Text>
          <Text variant="titleLarge">codigo de barras</Text>
        </Card.Content>
      </Card>
    </View>
  )
}