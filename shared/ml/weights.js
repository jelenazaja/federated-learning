
export const serializeWeights = (model) => {

    const tensors = model.getWeights();
    const result = [];

    for(const tensor of tensors){
        result.push({
            shape: [...tensor.shape],
            values: Array.from(tensor.dataSync())
        })
    }

    return result;

}

export const applyWeights = (tf, model, serializedWeights) => {

    const tensors = serializedWeights.map((weight) => { return tf.tensor(weight.values, weight.shape, "float32") });
    model.setWeights(tensors);
    tensors.forEach((tensor) => tensor.dispose());
}