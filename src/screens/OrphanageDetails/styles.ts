import { StyleSheet } from "react-native";
import { Dimensions } from "react-native";

export const styles = StyleSheet.create({
  containerScroll: {
    flex: 1,
    marginVertical: 0,
    marginHorizontal: 12,
  },
  ContainerImages: {
    height: 240,
  },
  ScrollImages: {},
  Picture: {
    width: Dimensions.get("window").width,
    height: 240,
  },
  ContainerOrphanage: {
    padding: 24,
  },
  Title: {
    color: "#4d6f80",
    fontSize: 30,
  },
  Description: {
    color: "#5c8599",
    lineHeight: 24,
    marginTop: 16,
  },
  ContainerMap: {
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1.2,
    borderColor: "#b3dae2",
    marginTop: 40,
    backgroundColor: "#e6f7fb",
  },
  Map: {
    width: "100%",
    height: 150,
  },
  Button: {
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#b3dae2",
  },
  TextButton: {
    color: "#0089a5",
  },
  Separator: {
    height: 0.8,
    width: "100%",
    backgroundColor: "#d3e2e6",
    marginVertical: 30,
    marginHorizontal: 0,
  },
  ContainerSchedule: {
    marginTop: 24,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  ContainerScheduleItemBlue: {
    width: "48%",
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: "#e6f7fb",
    borderColor: "#b3dae2",
  },
  TextScheduleItemBlue: {
    fontSize: 16,
    lineHeight: 24,
    marginTop: 20,
    color: "#5c8599",
  },
  ContainerScheduleItemGreen: {
    width: "48%",
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: "#edfff6",
    borderColor: "#a1e9c5",
  },
  TextScheduleItemGreen: {
    fontSize: 16,
    lineHeight: 24,
    marginTop: 20,
    color: "#37c77f",
  },
  ContainerScheduleItemRed: {
    width: "48%",
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: "#fef6f9",
    borderColor: "#ffbcd4",
  },
  TextScheduleItemRed: {
    fontSize: 16,
    lineHeight: 24,
    marginTop: 20,
    color: "#ff669d",
  },
});
