import { Button, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useMobileWallet } from '@wallet-ui/react-native-kit'
import { appStyles } from '@/constants/app-styles'

export function AccountFeatureConnect() {
  const { account, connect } = useMobileWallet()

  // return <Button disabled={!!account} title="Connect" onPress={connect} />
  return (
    <View style={appStyles.stack}>
    <TouchableOpacity onPress={connect} style={appStyles.primaryButton} 
    disabled={!!account}>
      <Text style={appStyles.buttonText}>
        Connect 
    </Text>
    </TouchableOpacity>
  </View>
  )
}
