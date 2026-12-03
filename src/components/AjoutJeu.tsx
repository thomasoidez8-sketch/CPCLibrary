import { Text, View } from 'react-native'
import React, {useState, useEffect} from 'react'
import * as SecureStore from 'expo-secure-store'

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
        headers: { 'Conent-Type': 'application/json'},
    });

    const data = await res.json();
    await SecureStore.setItemAsync('token', data.access_token);
    await SecureStore.setItemAsync('expirationTime', String(Date.now() + data.expires_in * 1000));

    return data.access_token;
}

export default function AjoutJeu () {

    const [texte, setTexte] = useState("")
    useEffect(() => {
        getToken().then(setTexte)
    }, [])

    return (
      <View>
        <Text>{texte}</Text>
      </View>
    );
}