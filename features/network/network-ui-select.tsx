import { Button, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SolanaCluster } from '@wallet-ui/react-native-kit'
import { appStyles } from '@/constants/app-styles'
import { Text } from 'react-native'

export function NetworkUiSelect({
  networks,
  selectedNetwork,
  setSelectedNetwork,
}: {
  networks: SolanaCluster[]
  selectedNetwork: SolanaCluster
  setSelectedNetwork: (network: SolanaCluster) => void
}) {
  return (
    <View style={appStyles.stack}>
      {networks
        .filter((i) => i.id !== selectedNetwork.id)
        .map((network) => (
          <View key={network.id}>
            {/* <Button
              disabled={selectedNetwork.id === network.id}
              onPress={() => setSelectedNetwork(network)}
              title={`Connect to ${network.label}`}
            /> */}

              <TouchableOpacity onPress={() => setSelectedNetwork(network)} 
              style={appStyles.primaryButton} 
              disabled={selectedNetwork.id === network.id}
              >
                <Text style={appStyles.buttonText}>
                      Connect to {network.label}
              </Text>
              </TouchableOpacity>
          </View>

        ))}
    </View>
  )
}
