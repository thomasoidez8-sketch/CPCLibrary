import { FlatList, Text, View } from 'react-native'
import React, {useState, useEffect} from 'react'
import * as SQLite from 'expo-sqlite'

import Disquette from '@/components/Disquette'

export default function Accueil() {

  const db = SQLite.useSQLiteContext()
  const [disquettes, setDisquettes] = useState<DisquetteData[]>([])

  async function getdisk() {
    const disks = await db.getAllAsync<DisquetteData>("SELECT id, nom FROM Disquettes ORDER BY dateAjout")
    setDisquettes(disks)
    console.log(disks)
  }

  useEffect(() =>{
    getdisk()
  }, []    
  )

  const renderDisk = ({item}: { item: DisquetteData }) => (
    <Disquette item={item}/>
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