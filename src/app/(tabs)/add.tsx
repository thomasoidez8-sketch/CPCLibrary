import React, { useState } from 'react'
import { Text, Image, TextInput, View, KeyboardAvoidingView, ScrollView, Alert, Pressable } from 'react-native'
import AjoutJeu from '@/components/AjoutJeu'
import * as SQLite from 'expo-sqlite'

const LIGNE_VIDE: JeuDisquette = { name: '', data: null }

export async function savegame(jeu: JeuDisquette, db: SQLite.SQLiteDatabase) {
  const nom = jeu.name.trim()

  const existant = await db.getFirstAsync<{id: number}>("SELECT id FROM Jeux WHERE nom = ? COLLATE NOCASE", nom)
  if (existant){
    return existant.id
  }
  const result = await db.runAsync('INSERT INTO Jeux (idApi, nom, coverUrl, url) VALUES (?, ?, ?, ?)', 
    jeu.data?.id ?? null,
    jeu.name,
    jeu.data?.cover?.url ?? null,
    jeu.data?.url ?? null
  )
  return result.lastInsertRowId
}

export default function add () {
  const db = SQLite.useSQLiteContext()

  const [name, setName] = useState("")
  const [lignes, setLignes] = useState([LIGNE_VIDE])
  const [enregistrement, setEnregistrement] = useState(false)

  async function save() {
    const jeux = lignes.filter(l => l.name.trim() !== '')

    if(name.trim() == '' || jeux.length == 0){
      Alert.alert('Informations manquantes, veuillez renseigner un nom et au moins un jeu.')
      return
    }

    setEnregistrement(true)

    const disk = await db.runAsync('INSERT INTO Disquettes (dateAjout,nom) VALUES (?, ?)',
      new Date().toISOString(), name.trim()
    );

    for(const jeu of jeux){
      const idJeu = await savegame(jeu, db)

      await db.runAsync('INSERT INTO DisquettesJeux (idDisk, idJeux) VALUES (?, ?)',
        disk.lastInsertRowId, idJeu
      )
    }
    setName('')
    setLignes([LIGNE_VIDE])
    Alert.alert('Disquette enregistrée avec succès !')
    setEnregistrement(false)
  }

  function majLigne(index: number, maj: JeuDisquette) {
    setLignes(previous => {
      const copie = previous.map((l,i) => (i===index ? maj : l))
      const lastIndex = copie.length-1
      if(copie[lastIndex].name.trim() !== ''){
        copie.push(LIGNE_VIDE)
      }
      return copie
    })
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
      <View className='bg-background w-[100vw] items-center pt-3'>
        <Text className='title2'> Ajouter une disquette </Text>
        <Text>-------------------------------------</Text>
      </View>
      <ScrollView
        className='scroll_screen'
        contentContainerClassName="scroll_content"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="none"
      >
        <View className='m-10 items-center'>
          <Text className='text my-2'>Nom de la disquette</Text>
          <TextInput
            placeholder='Dream Team Collection'
            onChangeText={(name => setName(name))}
            className='input'
            maxLength={30}
          />
          <Text className='text mt-5 mb-2'>Jeu(x)</Text>
          {lignes.map((ligne, i) =>
            <View key={i} className='flex-row items-center'>
              <AjoutJeu 
                texte={ligne.name}
                jeu={ligne.data} 
                onTexte={(texte) => majLigne(i, {name: texte, data: null})}
                onChoix={(jeu) => majLigne(i, {name: jeu.name, data: jeu})}
              />
              {ligne.data &&
                <Image source={require("@/assets/CPCLibrary/images/igdb.webp")} className='ico_igdb' resizeMode='contain'/>
              }
            </View>
          )}
        </View>
        <Pressable
          className='btn_save active:btn_save_click'
          onPress={save}
          disabled={enregistrement}
        >
          <Text className='text color-white'>Enregistrer</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

