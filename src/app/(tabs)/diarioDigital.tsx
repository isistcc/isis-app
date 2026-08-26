import { Cabecalho } from '@/components/Cabecalho'
import { StyleSheet} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Cores } from '@/constants/Cores'
import { Fontes } from '@/constants/Fontes'

export default function DiarioDigital() {
    return (
        <SafeAreaView style={estilos.conteiner}>
            <Cabecalho />
        </SafeAreaView>
    )
}

const estilos = StyleSheet.create({
    conteiner: {
        backgroundColor: Cores.primariaClara,
        flex: 1,
    },
})
