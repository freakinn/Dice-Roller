/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {Text,StyleSheet, View ,ImageSourcePropType, Image, TouchableOpacity} from 'react-native';
import { useState, type PropsWithChildren } from 'react';

import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import * as Haptics from 'react-native-haptic-feedback';

import DiceOne from '../assets/1.png'
import DiceTwo from '../assets/2.png'
import DiceThree from '../assets/3.png'
import DiceFour from '../assets/4.png'
import DiceFive from '../assets/5.png'
import DiceSix from '../assets/6.png'

const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false
};

type DiceProps=PropsWithChildren<{
  imageUrl:ImageSourcePropType
}>

const Dice=({imageUrl}:DiceProps)=>{
  return(
    <View>
      <Image style={styles.diceImage} source={imageUrl}/>
    </View>
  );
}

function App(){
  const [DiceImage,setDiceImage]=useState<ImageSourcePropType>(DiceOne)
  const DiceRoller=()=>{
    let randomNumber=Math.floor(Math.random()*6)+1;
    Haptics.trigger('impactHeavy', options);
    switch (randomNumber) {
      case 1:
        setDiceImage(DiceOne);
        break;

      case 2:
        setDiceImage(DiceTwo);
        break;
      
      case 3:
        setDiceImage(DiceThree);
        break;

      case 4:
        setDiceImage(DiceFour);
        break;
      
      case 5:
        setDiceImage(DiceFive);
        break;

      case 6:
        setDiceImage(DiceSix);
        break;
    
      default:
        setDiceImage(DiceOne);
    }
  }
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.diceContainer}>
        <Dice imageUrl={DiceImage}/>
      </View>
      <TouchableOpacity onPress={()=>DiceRoller()}>
        <Text style={styles.rollDiceBtnText}>Roll</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#131212ff',
  },
  diceContainer: {
    margin: 12,
  },
  diceImage: {
    width: 200,
    height: 200,
  },
  rollDiceBtnText: {
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderWidth: 2,
    borderRadius: 8,
    borderColor: '#E5E0FF',
    fontSize: 16,
    color: '#8EA7E9',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});

export default App;
