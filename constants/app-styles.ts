import { StyleSheet } from "react-native";

export const appStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#121212",
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 16,
  },

  card: {
    backgroundColor: "#1e1e1e",
    color: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2c2c2c",
    padding: 20,
  },

  stack: {
    gap: 12,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 12,
  },

  cardText: {
    color: "#cccccc", 
    fontWeight: 'bold'   // 👈 softer white for secondary info
  },

  subtitle: {
    fontSize: 16,
    color: "#cccccc",
    lineHeight: 24,
  },

  primaryButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 18,
    borderRadius: 14,
    width: "100%",
    alignItems: "center",
  },

  secondaryButton: {
    backgroundColor: "#1e1e1e",
    paddingVertical: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#4CAF50",
    width: "100%",
    alignItems: "center",
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },

  accentText: {
    color: "#4CAF50",
    fontWeight: "600",
  },
});