import React, { ReactNode } from 'react'
import { Text, useWindowDimensions, View } from 'react-native'
import { stylesGlobal } from '../theme/appTheme'

interface Props {
    children:ReactNode;
}

export const Body = ({children}:Props) => {
    const {height} = useWindowDimensions();
  return (
   <View style={{...stylesGlobal.containerBody, height:height *0.8}}>
    {children}
   </View>
  )
}
