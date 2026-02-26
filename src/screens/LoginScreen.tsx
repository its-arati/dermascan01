import React, { useState, useContext } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import axios from 'axios';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import { AuthContext } from '../context/AuthContext';

type Props = StackScreenProps<RootStackParamList, 'Login'>;

const LoginScreen: React.FC<Props> = ({ navigation }) => {
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const { login } = useContext(AuthContext);

    const handleLogin = async () => {
        // This is where you will eventuallly call Java API
        if (!email || !password){
            Alert.alert("Error:", "Please fill in all fields");
            return;
        }

        setLoading(true);
        try {
            //Replace 'localhost' with your IP if testing on a real phone
            const response = await axios.post('http://192.168.1.6:3000/login', {
                email: email,
                password: password
            });
            // const response = {
            //     data: {
            //         token: 'auth-token',
            //         user: {
            //             id: '123',
            //             email: 'mail@mail.com',
            //             name: 'Arati Maurya'
            //         }
            //     }
            // }
            //Update  global state with the token and user data from server
            login(response.data.token, response.data.user || { email, name: "User"});
            navigation.replace('Profile', { userId: response.data.user.id || email });
        } catch (error){
            Alert.alert("Login Failed:", "Invalid email or password");
        } finally {
            setLoading(false);
        }
        
    };

    return (
        <KeyboardAvoidingView
            behavior = {Platform.OS === 'ios' ? 'padding' : 'height'}
            style = {styles.container}
        >
            <View style = {styles.inner}>
                <Text style = {styles.header}>Welcome Back!</Text>
                <Text style = {styles.subHeader}>Sign in to access your health reports</Text>
                <TextInput
                    style = {styles.input}
                    placeholder = "Email Address"
                    placeholderTextColor = {'#2c3e50'}
                    value = {email}
                    onChangeText = {setEmail}
                    keyboardType = "email-address"
                    autoCapitalize = "none"
                />
                <TextInput
                    style = {styles.input}
                    placeholder = "Password"
                    placeholderTextColor = {'#2c3e50'}
                    value =  {password}
                    onChangeText = {setPassword}
                    secureTextEntry
                />
                <TouchableOpacity style = {styles.button} onPress =  {handleLogin} disabled = {loading}>
                    {loading? <ActivityIndicator color = "#2c3e50" /> : <Text style = {styles.buttonText}>Login</Text>}
                </TouchableOpacity>
                <View style = {styles.footer}>
                    <Text>Don't have an account?</Text>
                    <TouchableOpacity onPress = {() => navigation.navigate('Register')}>
                        <Text style = {styles.link}>Register</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: '#fff' 
    },
    inner: { 
        flex: 1, 
        justifyContent: 'center', 
        paddingHorizontal: 30 
    },
    header: { 
        fontSize: 28, 
        fontWeight: 'bold', 
        color: '#2c3e50', 
        textAlign: 'center' 
    },
    subHeader: { 
        fontSize: 16, 
        color: '#7f8c8d', 
        textAlign: 'center', 
        marginBottom: 40 
    },
    input: { 
        height: 50, 
        borderBottomWidth: 1, 
        borderBottomColor: '#555', 
        marginBottom: 20, 
        fontSize: 16,
        color: '#000',
    },
    button: { 
        backgroundColor: '#3498db', 
        paddingVertical: 15, 
        borderRadius: 8, 
        marginTop: 10 
    },
    buttonText: { 
        color: '#fff', 
        textAlign: 'center', 
        fontSize: 18, 
        fontWeight: 'bold' 
    },
    footer: { 
        flexDirection: 'row', 
        justifyContent: 'center', 
        marginTop: 25 
    },
    link: { 
        color: '#3498db', 
        fontWeight: 'bold' 
    },
});

export default LoginScreen;