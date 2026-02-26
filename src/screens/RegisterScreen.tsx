import React, { useState } from "react";
import { 
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView
} from "react-native";
import axios from 'axios';
import { StackScreenProps } from "@react-navigation/stack";
import { RootStackParamList } from "../types/navigation";

type Props = StackScreenProps<RootStackParamList, 'Register'>;

const RegisterScreen: React.FC<Props> = ({ navigation }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        //Basic validation
        if(!name || !email || !password) {
            Alert.alert("Error:", "Please fill in all fields");
            return;
        }
        setLoading(true);
        try{
            //Logic matches your provided curl: -d '{"email":"...","password":"...","name":"..."}'
            await axios.post('http://192.168.1.6:3000/register', {
                name: name,
                email: email,
                password: password
            });
            Alert.alert(
                "Registration Successfull!",
                "Your accounthas been created. Please login to continue.",
                [{ text: "OK", onPress: () => navigation.navigate('Login')}]
            );
        
        } catch (error: any) {
            console.error(error);
            Alert.alert("Registration Failed", "Could not create account. Is the server running?");
        } finally {
            setLoading(false);
        }
    };
    return (
        <KeyboardAvoidingView
        behavior = {Platform.OS === 'ios' ? 'padding' : 'height'}
        style = {styles.container}
        >
            <ScrollView contentContainerStyle = {styles.inner}>
                <Text style = {styles.title}>Join DermaScan</Text>
                <Text style = {styles.subtitle}>Start your wellness journey today</Text>

                <View style = {styles.form}>
                    <Text style = {styles.label}>Full Name</Text>
                    <TextInput
                        style = {styles.input}
                        placeholder = " full name"
                        value = {name}
                        onChangeText={setName}
                    />
                    <Text style = {styles.label}>Email Address</Text>
                    <TextInput
                        style = {styles.input}
                        placeholder = "email_address"
                        value = {email}
                        onChangeText = {setEmail}
                        keyboardType = "email-address"
                        autoCapitalize = "none"
                    />
                    <Text style = {styles.label}>Password</Text>
                    <TextInput
                        style = {styles.input}
                        placeholder = "........"
                        value = {password}
                        onChangeText = {setPassword}
                        secureTextEntry
                    />
                    <TouchableOpacity
                        style = {[styles.button, loading && styles.buttonDisabled]}
                        onPress = {handleRegister}
                        disabled = {loading}
                    >
                        {loading? (
                            <ActivityIndicator color = '#fff'/>
                        ) : (
                            <Text style = {styles.buttonText}>Create Account</Text>
                        )}
                    </TouchableOpacity>
                </View>
                <TouchableOpacity
                    style = {styles.footerLink}
                    onPress = {() => navigation.navigate('Login')}
                >
                    <Text style = {styles.footerText}>
                        Already have an account? <Text style = {styles.link}>Login</Text>
                    </Text>
                </TouchableOpacity>
                
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff'
    },
    inner: {
        padding: 30,
        justifyContent: 'center',
        minHeight: '100%'
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 10
    },
    subtitle: {
        fontSize: 16,
        color: '#7f8c8d',
        marginBottom: 30
    },
    form: {
        marginBottom: 20
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#34495e',
        marginBottom: 8
    },
    input: {
        backgroundColor: '#f8f9fa',
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#e9ecef',
        fontSize: 16
    },
    button: {
        backgroundColor: '#2ecc71',
        padding: 18,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
        elevation: 2
    },
    buttonDisabled: {
        backgroundColor: '#95a5a6',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold'
    },
    footerLink: {
        marginTop: 25,
        alignItems: 'center'
    },
    footerText: {
        color: '#7f8c8d',
        fontSize: 15
    },
    link: {
        color: '#23cc71',
        fontWeight: 'bold'
    }
});

export default RegisterScreen;