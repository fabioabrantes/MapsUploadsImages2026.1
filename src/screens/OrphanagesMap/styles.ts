import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get("window");
export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerMap: {
    width: "100%",
    height: "100%",
  },
  containerCallout: {
    width: 168,
    height: 46,
    backgroundColor: "rgba(255,255,255,0.8)",
    borderRadius: 16,
    justifyContent: "center",
    paddingLeft: 16,
    paddingRight: 16,
  },
  textCallout: {
    color: "#0089a5",
    fontSize: 14,
  },
  containerFooter: {
    position: "absolute",
    left: 24,
    right: 24,
    bottom: 32,
    backgroundColor: "#fff",
    borderRadius: 28,
    height: 46,
    paddingLeft: 24,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  textFooter: {
    color: "#8fa7b3",
  },
  button: {
    width: 56,
    height: 56,
    backgroundColor: "#15c3d6",
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  modalContent: {
    width: width * 0.8,
    height: 100,
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
});
