import { Button, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useMobileWallet } from '@wallet-ui/react-native-kit'
import { appStyles } from '@/constants/app-styles'

export function AccountFeatureDisconnect() {
  const { account, disconnect } = useMobileWallet()

  // return <Button disabled={!account} title="Disconnect" onPress={disconnect} />
  return (
    <View style={appStyles.stack}>
      <TouchableOpacity onPress={disconnect} style={appStyles.primaryButton} 
      disabled={!account}>
        <Text style={appStyles.buttonText}>
        Disconnect
      </Text>
      </TouchableOpacity>
    </View>
  )
}
