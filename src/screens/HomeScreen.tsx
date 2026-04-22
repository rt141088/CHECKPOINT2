import { useFocusEffect } from "expo-router";
import React from "react";
import { useCallback } from "react";

useFocusEffect(
  React.useCallback(() => {
    fetchAlunos();
  }, [])
);

function fetchAlunos() {
  throw new Error("Function not implemented.");
}
