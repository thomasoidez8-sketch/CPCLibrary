import { Pressable, Image, Text, TextInput, View } from 'react-native'
import React, {useState, useEffect} from 'react'
import * as SecureStore from 'expo-secure-store'
import clsx from 'clsx';

export async function getToken() {
    const authApi = process.env.EXPO_PUBLIC_OAUTH_API;
    const token = await SecureStore.getItemAsync('token');
    const expirationTime = Number(await SecureStore.getItemAsync('expirationTime'));
    
    if (token && Date.now() < expirationTime - 60_000) {
        return token;
    }

    const clientId = process.env.EXPO_PUBLIC_CLIENT_ID;
    const clientSecret = process.env.EXPO_PUBLIC_CLIENT_SECRET;

    const res = await fetch(`${authApi}/token?client_id=${clientId}&client_secret=${clientSecret}&grant_type=client_credentials`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json'},
    });

    const data = await res.json();
    await SecureStore.setItemAsync('token', data.access_token);
    await SecureStore.setItemAsync('expirationTime', String(Date.now() + data.expires_in * 1000));

    return data.access_token;
}

export async function getGames(titre: string){
    const baseUrl = process.env.EXPO_PUBLIC_BASE_API;
    const clientId = process.env.EXPO_PUBLIC_CLIENT_ID;
    const token = await SecureStore.getItemAsync('token');

    const res = await fetch(`${baseUrl}/games`, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Client-ID': `${clientId}`,
            'Authorization': `Bearer ${token}`,
        },
        body: `search "${titre.replace(/"/g,'')}";
            fields id,name,url,cover.url; 
            where platforms=(25,506); 
            limit 10;`
    });

    if (!res.ok) {
        console.warn('IGDB', res.status, await res.text());
        return [];
    }
    
    const data = await res.json();
    return data;
}

export default function AjoutJeu ({texte, jeu, onTexte, onChoix}: PropsAjout) {
    const [token,setToken] = useState("")
    useEffect(() => {
        getToken().then(setToken)
    }, [])

    const [suggestions,setSuggestions] = useState<JeuData[]>([])
    useEffect(() =>{
        if(!token || texte.length<2 || jeu) {setSuggestions([]); return}
        const attendre = setTimeout(async () => {
            const jeux = await getGames(texte)
            setSuggestions(jeux)
        }, 300)
        return () => clearTimeout(attendre)
    }, [texte,token, jeu])

    return (
      <View>
        <TextInput
            placeholder='Billy La Banlieue'
            value={texte}
            onChangeText={onTexte}
            className={clsx(!jeu?.id && 'input', jeu?.id && 'input_retreci')}
        />
        {suggestions.length>0 && (
            <View>
                {suggestions.map((jeu) =>(
                    <Pressable
                        key={jeu.id}
                        onPress={() => onChoix(jeu) }
                        className='proposition'
                    >
                        {jeu.cover &&
                            <Image className='ico_jeu' source={{uri: `https:${jeu.cover.url}`}} resizeMode='contain'/>
                        }
                        <Text className='flex-1'>{jeu.name}</Text>
                    </Pressable>
                ))}
            </View>
        )}
      </View>
    );
}