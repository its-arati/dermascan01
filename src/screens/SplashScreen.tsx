import React, { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { StackScreenProps } from "@react-navigation/stack";
import { RootStackParamList } from "../types/navigation";
import { SCREENS } from "../constants/routes";
import { APPLICATION } from "../constants/strings";

type Props = StackScreenProps<RootStackParamList, 'Splash'>;

const SplashScreen: React.FC<Props> = ({ navigation }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.replace('Login');
        }, 2000);
        return () => clearTimeout(timer);
    }, [navigation]);

    return (
        <View style = {styles.container}>
            <Text style = {styles.logo}>{APPLICATION.NAME}</Text>
            <Text style = {styles.version}>{APPLICATION.VERSION}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { 
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ffffff'
    },
    logo: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#2ecc71'
    },
    version: {
        fontSize: 16,
        fontWeight: 'normal',
        color: '#6a6a6a'
    }
});

export default  SplashScreen;