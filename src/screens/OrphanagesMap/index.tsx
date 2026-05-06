import { Modal, Text, TouchableOpacity, View } from "react-native";
import { useState } from "react";
import { Alert } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import MapView, { Marker, Callout } from "react-native-maps";
import { Feather } from "@expo/vector-icons";

import mapMarker from "../../images/map-marker.png";
import * as Location from "expo-location";

import api from "../../services/api";

import IAssociation from "../../dto/IAssociation";
import { styles } from "./styles";

type Coords = {
  latitude: number;
  longitude: number;
};
export function OrphanagesMap() {
  const [associations, setAssociations] = useState<IAssociation[]>(
    [] as IAssociation[]
  );

  const [selectedAssociation, setSelectedAssociation] =
    useState<IAssociation | null>(null);
  const [currentLocation, setCurrentLocation] = useState<Coords | null>(null);

  const navigation = useNavigation();

  function handlerNavigateToOrphanageDetails(id: number) {
    navigation.navigate("OrphanageDetails", { id });
  }

  function handleNavigateToCreateOrphanage() {
    navigation.navigate("SelectMapPosition");
  }

  async function getMyLocation() {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "é necessário habilitar a permissão para acesso a sua localização"
      );
      return;
    }
    let localization = await Location.getCurrentPositionAsync();
    setCurrentLocation(localization.coords);
  }

  // sempre que o usuário sair e voltar da tela, ela é disparada
  useFocusEffect(() => {
    getMyLocation();
    api
      .get("associations/all")
      .then((response) => {
        setAssociations(response.data);
      })
      .catch((error) => console.log(error));
  });

  return (
    <View style={styles.container}>
      {currentLocation && (
        <MapView
          style={{ width: "100%", height: "100%" }}
          showsUserLocation={true}
          initialRegion={{
            latitude: currentLocation.latitude,
            longitude: currentLocation.longitude,
            latitudeDelta: 0.008,
            longitudeDelta: 0.008,
          }}
          loadingEnabled
        >
          {associations.map((association) => (
            <Marker
              key={association.id}
              icon={mapMarker}
              coordinate={{
                latitude: association.latitude,
                longitude: association.longitude,
              }}
              onPress={() => setSelectedAssociation(association)}
            ></Marker>
          ))}
        </MapView>
      )}

      {selectedAssociation && (
        <Modal
          visible={true}
          transparent
          animationType="fade"
          onRequestClose={() => setSelectedAssociation(null)}
        >
          <TouchableOpacity
            style={styles.modalBackground}
            activeOpacity={1}
            onPressOut={() =>
              handlerNavigateToOrphanageDetails(selectedAssociation.id)
            }
          >
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>{selectedAssociation.name}</Text>
              <Text>Venham me conhecer. Mais detalhes é só clicar.</Text>
            </View>
          </TouchableOpacity>
        </Modal>
      )}
      <View
        style={[
          styles.containerFooter,
          { elevation: 3, shadowOffset: { width: 0, height: 3 } },
        ]}
      >
        <Text style={styles.textFooter}>
          {" "}
          {associations.length} associação{" "}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={handleNavigateToCreateOrphanage}
        >
          <Feather name="plus" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
