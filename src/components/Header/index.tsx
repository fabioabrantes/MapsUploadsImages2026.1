import { View, Text, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";

import { styles } from "./styles";

interface HeaderProps {
  title: string;
  showIconeX?: boolean;
  screenBack: "OrphanagesMap" | "SelectMapPosition";
}

export function Header({ title, screenBack, showIconeX = false }: HeaderProps) {
  const navigation = useNavigation();

  function handlerGoToAppHomepage() {
    navigation.navigate("OrphanagesMap"); // vai para rota do mapa
  }

  function handlerGoBack() {
    navigation.navigate(screenBack); // vai para rota do mapa
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handlerGoBack}>
        <Feather name="arrow-left" size={24} color="#15b6d6" />
      </TouchableOpacity>

      <Text style={styles.title}> {title} </Text>

      {showIconeX ? (
        <TouchableOpacity onPress={handlerGoToAppHomepage}>
          <Feather name="x" size={24} color="#ff669d" />
        </TouchableOpacity>
      ) : (
        <View />
      )}
    </View>
  );
}
