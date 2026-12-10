import { Alert, Image, Linking, Modal, Pressable, ScrollView, Text, View } from 'react-native'
import * as SQLite from 'expo-sqlite'
import { useEffect, useState } from 'react'

const MAX_JEUX = 5

export default function Disquette({item, n, onDel}: { item: DisquetteData; n:number; onDel: () => void }) {
  const db = SQLite.useSQLiteContext()
  const [everyGames, setEveryGames] = useState<JeuLocal[]>([])
  const [games, setGames] = useState<JeuLocal[]>([])
  const [nbGames, setNbGames] = useState(0)

  const [visible, setVisible] = useState(false)

  async function GetGames() {
    const games_on_disk = await db.getAllAsync<JeuLocal>(`SELECT id, idApi, nom, coverUrl, url FROM Jeux
                                                JOIN DisquettesJeux AS dj
                                                  ON Jeux.id = dj.idJeux 
                                                WHERE dj.idDisk = ?`,item.id)
    setEveryGames(games_on_disk)
    const jeux_a_afficher = games_on_disk.slice(0,MAX_JEUX)
    const nb_jeux_sup = games_on_disk.length - MAX_JEUX
    setGames(jeux_a_afficher)
    setNbGames(nb_jeux_sup)
  }

  function ConfirmationDel() {
    Alert.alert('Supprimer la disquette ?', item.nom, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: DelDisk },
    ], { cancelable: true })
  }

  async function DelDisk() {
    await db.runAsync("DELETE FROM DisquettesJeux WHERE idDisk = ?;", item.id)    
    await db.runAsync("DELETE FROM Disquettes WHERE id = ?", item.id)
    await db.runAsync("DELETE FROM Jeux WHERE id NOT IN (SELECT idJeux FROM DisquettesJeux)")
    setVisible(false)
    onDel()
  }

  useEffect(() => {
    GetGames()
  },[])

  return (
    <View>
      <Pressable style={{flex:1}} className='line' onPress={() => {setVisible(!visible)}}>
        <View className='disk_bubble'>
          <Image source={require("@/assets/CPCLibrary/images/disquette.png")} className='disk_img' resizeMode='contain'/>
          <Text className='disk_txt'>{item.nom}</Text>
        </View>
        <View className='flex-1 flex-row flex-wrap'>
          {games.map((jeu) => (
            <Image key={jeu.id} className='ico_jeu' source={jeu.coverUrl ? {uri: `https:${jeu.coverUrl}`} : require('@/assets/CPCLibrary/images/inconnu.jpg')} resizeMode='contain'/>
          ))}
          {nbGames > 0 && (
            <View className='plus'>
              <Text className='text-[35px] font-bold'>+ {nbGames}</Text>
            </View>
          )}
        </View>
        <Text className='disk_id'>{n}</Text>
      </Pressable>
      
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <Pressable className='flex-1 bg-black/50' onPress={() => setVisible(false)}></Pressable>
        <View className='modal'>
          <Text className='title2'>{item.nom}</Text>
          <Text className='mb-2'>-------------------------------------</Text>
          <ScrollView className='games_view' contentContainerClassName='games_content'>
            {everyGames.map((jeu) => {
              if (jeu.coverUrl){
                return (
                  <Pressable
                    key={jeu.id}
                    onPress={() => jeu.url && Linking.openURL(jeu.url)}
                  >
                    <Image className='game_cover' source={{uri: `https:${jeu.coverUrl.replace('t_thumb', 't_cover_big')}`}} resizeMode='contain'/>
                  </Pressable>
                )
              }
              return (
                <View className='unknow_game' key={jeu.id}>
                  <Image className='w-[79px] h-[79px]' source={require('@/assets/CPCLibrary/images/inconnu.jpg')} resizeMode='contain'/>
                  <Text className='unknow_title'>{jeu.nom}</Text>
                </View>
              )
            })}
          </ScrollView>
          <Pressable
            className='del_btn'
            onPress={() => ConfirmationDel()}
          >
            <Text className='text'>Supprimer</Text>
          </Pressable>
          <Pressable
            className='close_btn'
            onPress={() => setVisible(false)}
          >
            <Text className='text'>Fermer</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
    
  )
}