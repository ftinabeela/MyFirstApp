import { View, Text, StyleSheet, FlatList, Button, Pressable } from 'react-native'
import React from 'react'
import { useEffect, useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import Post from '../Components/Post'
import { collection, query, where, onSnapshot } from 'firebase/firestore'
import { db } from '../config/firebase'
import {useNavigation} from "@react-navigation/native"


const Homescreen = () => {
  const navigation = useNavigation ()

  const [posts, setPosts] = useState([])

  useEffect(() => {

    const unsubscribe = onSnapshot(collection(db, 'Posts'), (snapshot) => {

      const _posts = []

      snapshot.forEach((doc) => {
        _posts.push({ ...doc.data(), id: doc.id })
      })

      setPosts(_posts)

    })

    return unsubscribe

  }, [])

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        renderItem={({ item }) => (
          <Post
            likes={item.data.likes}
            comments={item.data.comments}
            reposts={item.data.reposts}
            name={item.name}
            username={item.username}
            photoURL={item.photoURL}
            createdAt={item.createdAt}
          >

            {item.content}
          </Post>
        )}
        keyExtractor={(item) => item.id}
      />

      <Pressable style={styles.button} onPress={() => navigation.navigate("Content")}>
      </Pressable>
      <Button title='Change screen' onPress={() => navigation.navigate('Content')}></Button>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#a6ca97',
    alignItems: 'center',
    justifyContent: 'center',
  },
});


export default Homescreen

