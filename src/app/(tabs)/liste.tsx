import { FlatList, Text, View } from 'react-native'
import React, {useState} from 'react'

import Disquette from '@/components/Disquette'

export default function Accueil() {
  const renderDisk = ({item}: { item: DisquetteData }) => (
    <Disquette item={item}/>
  ) 
  return (
    <View className='mainscreen'>
      <Text className='title2'> Liste des disquettes </Text>
      <Text>-------------------------------------</Text>
      <FlatList
        data={[{id: '1'},{id: '2'}]}
        renderItem={renderDisk}
        keyExtractor={(item) => item.id}
      />
    </View>
  )
}