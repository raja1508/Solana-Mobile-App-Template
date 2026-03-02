import { useState } from 'react'
import { Button, TouchableOpacity, View, Text } from 'react-native'
import { appStyles } from '@/constants/app-styles'
import { useMobileWallet } from '@wallet-ui/react-native-kit'
import { Address } from '@solana/kit'

export function AccountFeatureSignMessage({ address }: { address: Address }) {
  const { signMessage } = useMobileWallet()
  const [title, setTitle] = useState('Sign Message')
  async function submit() {
    try {
      await signMessage(new TextEncoder().encode(`Signing a message with ${address}`))
      setTitle('Message Signed!')
      console.log('Message signed!')
    } catch (e) {
      setTitle('Sign Message Failed')
      console.log(`Error signing message: ${e}`)
    }
  }
  return (
    <View style={appStyles.stack}>
      <TouchableOpacity onPress={submit} style={appStyles.primaryButton} >
        <Text style={appStyles.buttonText}>
        {title}
      </Text>
      </TouchableOpacity>
    </View>
  )
}
