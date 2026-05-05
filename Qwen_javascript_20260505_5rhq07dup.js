import AsyncStorage from '@react-native-async-storage/async-storage';

const CHILDREN_KEY = '@molahazati_children';

export const getChildren = async () => {
  const json = await AsyncStorage.getItem(CHILDREN_KEY);
  return json ? JSON.parse(json) : [];
};

export const saveChildren = async (children) => {
  await AsyncStorage.setItem(CHILDREN_KEY, JSON.stringify(children));
};

export const addChild = async (child) => {
  const children = await getChildren();
  children.push(child);
  await saveChildren(children);
  return children;
};

export const addObservation = async (childId, observation) => {
  const children = await getChildren();
  const child = children.find(c => c.id === childId);
  if (!child) return children;
  child.observations.push(observation);
  await saveChildren(children);
  return children;
};