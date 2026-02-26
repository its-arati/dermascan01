import { StackScreenProps } from "@react-navigation/stack";
import React, { useEffect, useState, useContext } from "react";
import {
    View, 
    Text, 
    StyleSheet, 
    ActivityIndicator, 
    TouchableOpacity,
    Image
} from "react-native";
import { RootStackParamList } from "../types/navigation";
import { AuthContext } from "../context/AuthContext";

type Props = StackScreenProps<RootStackParamList, 'Profile'>;

const ProfileScreen: React.FC<Props> = ({ navigation }) => {
    //Get user data and logout function from Context
    const { user, logout } = useContext(AuthContext);

    const handleLogout = () => {
        logout();
        navigation.replace('Login');
    };
    return (
        <View style = {styles.container}>
            <View style = {styles.header}>
                <Text style = {styles.headerTitle}>My Health Profile</Text>
            </View>
            <View  style = {styles.profileCard}>
                <View style = {styles.avatarPlaceHolder}>
                    <Text style = {styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
                </View>
                <Text style = {styles.userName}>{user?.name || "Guest User"}</Text>
                <Text style = {styles.userEmail}>{user?.email}</Text>
            </View>
            <View  style = {styles.infoSection}>
                <Text style = {styles.sectionTitle}>Account Details</Text>
                <View style = {styles.infoRow}>
                    <Text style = {styles.infoLabel}>Status</Text>
                    <Text style = {styles.infoValue}>Active Verified</Text>
                </View>
            </View>
            <TouchableOpacity style = {styles.logoutButton} onPress = {handleLogout}>
                <Text style = {styles.logoutButtonText}>Sign Out</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f7f6'
    },
    header: {
        padding: 50,
        backgroundColor: '#3498db',
        alignItems: 'center'
    },
    headerTitle: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold'
    },
    profileCard: {
        marginTop: -40,
        marginHorizontal: 20,
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 25,
        alignItems: 'center',
        elevation: 5
    },
    avatarPlaceHolder: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#eee',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15
    },
    avatarText: {
        fontSize: 30,
        color: '#7f8c8d',
    },
    userName: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#2c3e50'
    },
    userEmail: {
        color: '#95a5a6',
        marginTop: 5
    },
    infoSection: {
        padding: 20,
        marginTop: 20
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#7f8c8d',
        marginBottom: 10
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10
    },
    infoLabel: {
        color: '#7f8c8d',
    },
    infoValue: {
        fontWeight: 'bold',
        color: '#2ecc71',
    },
    logoutButton: {
        margin: 20,
        padding: 18,
        backgroundColor: '#e74c3c',
        borderRadius: 10,
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0
    },
    logoutButtonText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold'
    }
});

export default ProfileScreen;

