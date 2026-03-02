import { NetworkFeatureIndex } from '@/features/network/network-feature-index'
import { AccountFeatureIndex } from '@/features/account/account-feature-index'
import { AppConfig } from '@/constants/app-config'
import { ScrollView, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import { appStyles } from '@/constants/app-styles'

export default function HomeScreen() {
  return (
    <SafeAreaView style={appStyles.screen}>
    <ScrollView showsVerticalScrollIndicator={false} style={{flex: 1}}>

      <View style={appStyles.stack}>
        <Text style={appStyles.title}>App Config</Text>
        <View style={appStyles.card}>
          <Text style={{color: "#ffffff"}}>
            Name <Text style={appStyles.cardText}>{AppConfig.identity.name}</Text>
          </Text>
          <Text style={{color: "#ffffff"}}>
            URL <Text style={appStyles.cardText}>{AppConfig.identity.uri}</Text>
          </Text>
        </View>
        <AccountFeatureIndex />
        <NetworkFeatureIndex />
      </View>
    </ScrollView>
    </SafeAreaView>
  )
}
