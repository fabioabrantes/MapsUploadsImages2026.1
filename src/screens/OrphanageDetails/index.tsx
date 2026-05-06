import { useEffect, useState } from "react";
import {
  Image,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useRoute } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";

import { Load } from "../../components/Load";

import mapMarker from "../../images/map-marker.png";

import api from "../../services/api";
import Association from "../../dto/IAssociation";
import { styles } from "./styles";

interface ImageUrl {
  id: number;
  url: string;
}
interface IAssociation extends Association {
  about: string;
  instructions: string;
  opening_hours: string;
  open_on_weekends: boolean;
  imagesPath: Array<ImageUrl>;
}

interface ParamsId {
  id: number;
}
export function OrphanageDetails() {
  const [association, setAssociation] = useState<IAssociation>();

  const route = useRoute();
  const { id } = route.params as ParamsId;
  console.log(id);

  useEffect(() => {
    api.get(`associations/detail/${id}`).then((response) => {
      console.log(response.data);
      setAssociation(response.data);
    });
  }, [id]);

  function handleOpenGoogleMapsRoute() {
    Linking.openURL(
      `https://www.google.com/maps/dir/?api=1&destination=${association?.latitude},${association?.longitude}`
    );
  }

  if (!association) {
    return <Load />;
  }

  return (
    <ScrollView style={styles.containerScroll}>
      <View style={styles.ContainerImages}>
        <ScrollView horizontal pagingEnabled>
          {association.imagesPath &&
            association.imagesPath.map((image) => {
              return (
                <Image
                  style={styles.Picture}
                  key={image.id}
                  source={{ uri: image.url }}
                  resizeMode="cover"
                />
              );
            })}
        </ScrollView>
      </View>

      <View style={styles.ContainerOrphanage}>
        <Text style={styles.Title}>{association.name}</Text>

        <Text style={styles.Description}>{association.about}</Text>

        <View style={styles.ContainerMap}>
          <MapView
            style={styles.Map}
            initialRegion={{
              latitude: association.latitude,
              longitude: association.longitude,
              latitudeDelta: 0.008,
              longitudeDelta: 0.008,
            }}
            zoomEnabled={false}
            pitchEnabled={false}
            scrollEnabled={false}
            rotateEnabled={false}
          >
            <Marker
              icon={mapMarker}
              coordinate={{
                latitude: association.latitude,
                longitude: association.longitude,
              }}
            />
          </MapView>

          <TouchableOpacity
            style={styles.Button}
            onPress={handleOpenGoogleMapsRoute}
          >
            <Text style={styles.TextButton}> ver rotas no google maps</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.Separator} />

      <Text style={styles.Title}>Instruções para visitar</Text>

      <Text style={styles.Description}>{association.instructions}</Text>

      <View style={styles.ContainerSchedule}>
        <View style={styles.ContainerScheduleItemBlue}>
          <Feather name="clock" size={40} color="#2ab5d1" />
          <Text style={styles.TextScheduleItemBlue}>
            Segunda à sexta {association.opening_hours}
          </Text>
        </View>

        {association.open_on_weekends ? (
          <View style={styles.ContainerScheduleItemGreen}>
            <Feather name="clock" size={40} color="#2ab5d1" />

            <Text style={styles.TextScheduleItemGreen}>
              Atendemos no final de semana
            </Text>
          </View>
        ) : (
          <View style={styles.ContainerScheduleItemRed}>
            <Feather name="clock" size={40} color="#ff669d" />

            <Text style={styles.TextScheduleItemRed}>
              Atendemos no final de semana
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}
