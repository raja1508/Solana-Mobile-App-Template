import { Button, Text, TouchableOpacity, View } from 'react-native'
import { appStyles } from '@/constants/app-styles'
import { getAddMemoInstruction } from '@solana-program/memo'
import { useMobileWallet } from '@wallet-ui/react-native-kit'
import { Address, Instruction } from '@solana/kit'

export function AccountFeatureSignTransaction({ address }: { address: Address }) {
  const { sendTransaction } = useMobileWallet()

  async function submit() {
    console.log('submit')
    try {
      const instructions: Instruction[] = [
        // You can add more instructions here
        getAddMemoInstruction({ memo: `gm from Mobile Wallet Adapter - ${address}` }),
      ]

      const signature = await sendTransaction(instructions)

      console.log(`Signed transaction: ${signature}!`)
    } catch (e) {
      console.log(`Error signing transaction: ${e}`)
    }
  }
  return (
    <View style={appStyles.stack}>
      <TouchableOpacity onPress={submit} style={appStyles.primaryButton} >
        <Text style={appStyles.buttonText}>
        Sign transaction
      </Text>
      </TouchableOpacity>
    </View>
  )
}
