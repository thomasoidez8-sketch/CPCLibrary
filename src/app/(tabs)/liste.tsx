import { FlatList, Text, View } from 'react-native'
import React, {useCallback, useState} from 'react'
import * as SQLite from 'expo-sqlite'

import Disquette from '@/components/Disquette'
import { useFocusEffect } from 'expo-router'

export default function Accueil() {

  const db = SQLite.useSQLiteContext()
  const [disquettes, setDisquettes] = useState<DisquetteData[]>([])

  async function getdisk() {
    const disks = await db.getAllAsync<DisquetteData>("SELECT id, nom FROM Disquettes ORDER BY dateAjout")
    setDisquettes(disks)
  }

  useFocusEffect(
    useCallback(() => {
      getdisk()
    },[])  
  )

  const renderDisk = ({item, index}: { item: DisquetteData; index:number }) => (
    <Disquette item={item} n={index+1} onDel={getdisk}/>
  ) 
  return (
    <View className='mainscreen'>
      <Text className='title2'> Liste des disquettes </Text>
      <Text>-------------------------------------</Text>
      <FlatList
        data={disquettes}
        renderItem={renderDisk}
        keyExtractor={(item) => item.id}
      />
    </View>
  )
}