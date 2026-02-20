import React from 'react'
import { Text, useWindowDimensions } from 'react-native';
import { stylesGlobal } from '../theme/appTheme';

interface Props {
    title:string;
}

export const Title = ({title}:Props) => {
    const {height} = useWindowDimensions();
  return (
    <Text style={{...stylesGlobal.title, height: height *0.05}}>{title}</Text>
  )
}
