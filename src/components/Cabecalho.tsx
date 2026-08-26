import { StyleSheet, Text, View, Pressable, Alert, Image } from 'react-native'
import { router, Link } from 'expo-router'
import { Fontes } from '@/constants/Fontes'
import { Cores } from '@/constants/Cores'
import { SignOutIcon } from '@primer/octicons-react'

export function Cabecalho() {
    const sair = () => {
        router.replace('/')
    }

    return (
        <View style={estilos.conteiner}>
            <Pressable
                onPress={() => router.navigate('/home')}>
                <Image
                    style={estilos.logo}
                    source={require('@/assets/images/logo.png')}
                />
            </Pressable>

            <View style={estilos.aDireita}>
                <Pressable
                    onPress={() => router.navigate('/sobre')}>
                    <Text style={estilos.subTitulo}>
                        Sobre
                    </Text>
                </Pressable>

                <Pressable style={estilos.campo}>
                    <Image
                    style={estilos.icone}
                    source={require('@/assets/icones/usuario.png')}
                    />
                    <Text style={estilos.rotulo}>Conta</Text>
                </Pressable>
            </View>
        </View>

    )
}

const estilos = StyleSheet.create({
    conteiner: {
        flexDirection: 'row',
        backgroundColor: Cores.fundo,
        alignItems: 'center',
        padding: 8,
        minHeight: 55,
    },

    logo: {
        width: 150,
        height: 50,
        margin: 10,
    },

aDireita: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 'auto',
    gap: 10,
},

    icone: {
        width: 12,
        height: 12,
    },
    campo: {
        width: 80,
        height: 20,
        padding: 10,
        gap: 10,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: Cores.primariaEscura,
        backgroundColor: Cores.fundo,
    },
    rotulo: {
        color: Cores.primariaEscura,
        fontSize: Fontes.pequeno,
        borderColor: Cores.primariaEscura,
        backgroundColor: Cores.fundo,
    },
    subTitulo: {
        fontSize: Fontes.pequeno,
        color: Cores.subtitulo,
    }
})