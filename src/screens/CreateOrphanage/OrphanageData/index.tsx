import { useState } from "react";
import { useRoute, useNavigation } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import { Feather } from "@expo/vector-icons";

import api from "../../../services/api";

import { styles } from "./styles";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface ParamsPositions {
  position: {
    latitude: number;
    longitude: number;
  };
}

export function OrphanageData() {
  const [name, setName] = useState("");
  const [about, setAbout] = useState("");
  const [instructions, setInstructions] = useState("");
  const [opening_hours, setOpeningHours] = useState("");
  const [open_on_weekends, setOpenOnWeekends] = useState("");
  const [imagesPath, setImagesPath] = useState<string[]>([]);

  const navigation = useNavigation();
  const route = useRoute();
  const { position } = route.params as ParamsPositions;

  //https://www.npmjs.com/package/expo-image-picker
  async function handleSelectImages() {
    // tenho acesso a galeria de fotos e não a câmera
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    /* console.log(status); */
    if (status !== "granted") {
      // granted é quando o usuário deu permissão
      alert("Eita, precisamos de acesso às suas fotos...");
      return;
    }
    let result = await ImagePicker.launchImageLibraryAsync({
      // permite ao usuario editar a imagem (crop), antes de subir o app
      allowsEditing: true,
      quality: 1,
      //quero apensas imagems e não vídeo tb
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });
    /* console.log(result); */
    if (!result.canceled) {
      // se cancelou o upload da imagem
      // questão do conceito de imutabilidade. sempre que uma imagem for adicionado,
      //temos que copiar as imagens que tinha antes no array.
      //se não vai apagar na próxima renderização. pois começa sempre do zero
      setImagesPath([...imagesPath, result.assets[0].uri]);
      console.log(imagesPath[0]);
    }
  }

  async function handleCreateOrphanage() {
    const { latitude, longitude } = position;

    // estamos usando o formdata em vez no formato json. pois temos arquivos de imagens
    const data = new FormData();

    data.append("name", name);
    data.append("about", about);
    data.append("latitude", String(latitude));
    data.append("longitude", String(longitude));
    data.append("instructions", instructions);
    data.append("opening_hours", opening_hours);
    data.append("open_on_weekends", open_on_weekends);

    imagesPath.forEach((imageURI, index) => {
      data.append("images", {
        name: `image${index}.jpg`,
        type: "image/jpg",
        uri: imageURI,
      } as any); // por que não tem formato definido. problema do react native que não tem o name da imagem
    });

    const config = {
      headers: { "content-type": "multipart/form-data" },
    };

    await api.post("associations/register", data, config);
    navigation.navigate("OrphanagesMap");
  }

  return (
    <ScrollView style={styles.ContainerScroll}>
      <Text style={styles.Title}>Dados</Text>

      <Text style={styles.Label}>Nome</Text>
      <TextInput
        style={styles.Input}
        value={name}
        textAlignVertical="top"
        onChangeText={(text) => setName(text)}
      />

      <Text style={styles.Label}>Sobre</Text>
      <TextInput
        style={styles.InputArea}
        multiline
        textAlignVertical="top"
        value={about}
        onChangeText={setAbout}
      />

      <Text style={styles.Label}>Fotos</Text>
      <View style={styles.ContainerUploadImage}>
        {imagesPath.map((imgUri) => (
          <Image style={styles.Picture} key={imgUri} source={{ uri: imgUri }} />
        ))}
      </View>

      <TouchableOpacity
        style={styles.ButtonUploadImages}
        onPress={handleSelectImages}
      >
        <Feather name="plus" size={24} color="#15B6D6" />
      </TouchableOpacity>

      <Text style={styles.Title}>Visitação</Text>

      <Text style={styles.Label}>Instruções</Text>
      <TextInput
        style={styles.InputArea}
        textAlignVertical="top"
        multiline
        value={instructions}
        onChangeText={setInstructions}
      />

      <Text style={styles.Label}>Horário de visitas</Text>
      <TextInput
        style={styles.Input}
        textAlignVertical="top"
        value={opening_hours}
        onChangeText={setOpeningHours}
      />

      <View style={styles.ContainerSwitch}>
        <Text style={styles.Label}>Atende no final de semana?</Text>
        <TextInput
          style={styles.Input}
          textAlignVertical="top"
          value={open_on_weekends}
          onChangeText={setOpenOnWeekends}
        />
      </View>

      <TouchableOpacity
        style={styles.NextButton}
        onPress={handleCreateOrphanage}
      >
        <Text style={styles.TextNextButton}>Cadastrar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
