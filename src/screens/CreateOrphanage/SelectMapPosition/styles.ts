import { Dimensions, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  NextButton: {
    position: "absolute",
    left: 24,
    right: 24,
    bottom: 40,
    backgroundColor: "#15c3d6",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    height: 56,
  },
  TextNextButton: {
    color: "#ffffff",
    fontSize: 16,
  },
  MapContainer: {
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height,
  },
});
