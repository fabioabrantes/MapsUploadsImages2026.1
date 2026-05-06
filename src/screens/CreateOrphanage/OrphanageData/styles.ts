import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  ContainerScroll: {
    flex: 1,
    marginVertical: 0,
    marginHorizontal: 12,
  },
  Title: {
    color: "#5c8599",
    fontSize: 24,
    marginBottom: 32,
    paddingBottom: 24,
    borderBottomWidth: 0.8,
    borderBottomColor: "#D3E2E6",
  },
  Label: {
    color: "#8fa7b3",
    marginBottom: 8,
  },
  Input: {
    backgroundColor: "#fff",
    borderWidth: 1.4,
    borderColor: "#d3e2e6",
    borderRadius: 20,
    height: 56,
    paddingVertical: 18,
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  InputArea: {
    backgroundColor: "#ffffff",
    borderWidth: 1.4,
    borderColor: "#d3e2e6",
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 24,
    marginBottom: 16,

    height: 110,
  },
  ContainerUploadImage: {
    flexDirection: "row",
  },
  Picture: {
    width: 64,
    height: 64,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  ButtonUploadImages: {
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    borderStyle: "dashed",
    borderColor: "#96d2f0",
    borderWidth: 1.4,
    borderRadius: 20,
    height: 56,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 32,
  },
  ContainerSwitch: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
  },
  NextButton: {
    backgroundColor: "#15c3d6",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    height: 56,
    marginTop: 32,
    marginBottom: 12,
  },
  TextNextButton: {
    color: "#ffffff",
    fontSize: 16,
  },
});

