import { Image, Text, View } from 'react-native'

export default function Disquette({item}: { item: DisquetteData }) {
    return (
      <View style={{flex:1}} className='line'>
        <Image source={require("@/assets/CPCLibrary/images/disquette.png")} className='disk_img' resizeMode='contain'/>

        <Text className='disk_id'>{item.id}</Text>
      </View>
    )
}