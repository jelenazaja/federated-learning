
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

   /*const tensors = serializedWeights.map((weight) => { return tf.tensor(weight.values, weight.shape, "float32") });
    model.setWeights(tensors);
    tensors.forEach((tensor) => tensor.dispose());*/


    tf.tidy(() => {

        const tensors = serializedWeights.map((weight) =>
            tf.tensor(weight.values, weight.shape, "float32")
        );

        model.setWeights(tensors);
    });
}

export const validateWeights = (weights, currentGlobalWeights) => {

    if(!Array.isArray(weights)){
        return false;
    }

    if(weights.length !== currentGlobalWeights.length){
       return false;
    }

    for(let i = 0; i < weights.length; i++){
       const weight = weights[i];
       const currentWeight = currentGlobalWeights[i];

       if(!weight || !Array.isArray(weight.values) || !Array.isArray(weight.shape)){
           return false;
       }

       if(weight.shape.length !== currentWeight.shape.length || !weight.shape.every((dim, index) => dim === currentWeight.shape[index])){
           return false;
       }

       if(weight.values.length !== currentWeight.values.length){
           return false;
       }

       if(!weight.values.every(Number.isFinite)){
           return false;
       }

    }

    return true;
} 

export const subtractWeights = (localWeights, globalWeights) => {

    if(!validateWeights(localWeights, globalWeights)){
        throw new Error("Invalid weight structure");
    }

    return localWeights.map((tensor, tensorIndex) => ({
        shape: [...tensor.shape],
        values: tensor.values.map((value, valueIndex) =>
            value - globalWeights[tensorIndex].values[valueIndex]
        )
    }));
};

export const addWeights = (globalWeights, deltaWeights) => {

    if(!validateWeights(deltaWeights, globalWeights)){
        throw new Error("Invalid weight structure");
    }

     return globalWeights.map((tensor, tensorIndex) => ({
        shape: [...tensor.shape],
        values: tensor.values.map((value, valueIndex) =>
            value + deltaWeights[tensorIndex].values[valueIndex]
        )
    }));
};