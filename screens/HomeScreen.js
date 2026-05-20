import { View, Text, Image } from 'react-native'
import React, { useLayoutEffect } from 'react'
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {

    const navigation = useNavigation();

    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false
        })
    }, [])

    return (
        <SafeAreaView>
            <Text>Home Screen
                {/* Header */}
                <View className='flex-row pb-4 items-center mx-4 space-x-2'>
                    <Image source={{
                        uri: 'https://links.papareact.com/wru'
                    }}
                        className='h-16 w-16 p-4 rounded-full bg-gray-200'
                    />

                </View>
                <Text className='font-bold text-gray-400 text-xs'>Delivery Now!</Text>
                <Text className='font-bold text-xl'>Current Location</Text>
            </Text>
        </SafeAreaView>
    )
}

export default HomeScreen;