import React, { useState } from 'react'
import { Text, TextInput, View } from 'react-native'
import AjoutJeu from '@/components/AjoutJeu'

export default function add () {
    const [name, setName] = useState("")
    const [titre, setTitre] = useState("")

    return (
      <View className='mainscreen'>
        <Text className='title2'> Ajouter une disquette </Text>
        <Text>-------------------------------------</Text>
        <TextInput
            placeholder='Dream Team Collection'
            onChangeText={(name => setName(name))}
            className='input'
        />
        <AjoutJeu texte={titre} setTexte={setTitre}/>
      </View>
    )
  }

