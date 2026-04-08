export function createStore(initialState) {
  let state = structuredClone(initialState);
  const listeners = new Set();

  function getState() {
    return structuredClone(state);
  }

  function setState(partialState) {
    state = {
      ...state,
      ...partialState
    };

    listeners.forEach((listener) => listener(getState()));
  }

  function update(key, updater) {
    const nextValue = updater(state[key]);
    setState({ [key]: nextValue });
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  return {
    getState,
    setState,
    update,
    subscribe
  };
}

export const store = createStore({
  route: 'dashboard',
  dashboard: null,
  subjects: [],
  tasks: [],
  notes: [],
  sessions: [],
  settings: null,
  ui: {
    loading: false,
    error: '',
    success: ''
  }
});
