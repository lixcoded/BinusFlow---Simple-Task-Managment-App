import React from "react";
import {createContext , useContext , useState} from "react";

interface ColorContextType {
    colors : string[];
    addColor : (colors : string) => void
    removeColor : (colors : string) => void
}

const ColorContext = createContext<ColorContextType | null>(null);

export const ColorContextProvider : React.FC<{children : React.ReactNode}> = ({children}) => {
    const [colors , setColors] = useState<string[]>([
        '#FF6B6B', 
        '#4ECDC4', 
        '#45B7D1', 
        '#FFA07A', 
        '#98D8C8'
    ]);

    const addColor = (color : string) => {
        colors.includes(color) ? alert("Color already exist") : setColors(prev => ([...prev , color]))
    } 

    const removeColor = (color : string) => {
        setColors(prev => (prev.filter(c => c !== color)))
    }

    return(
        <ColorContext.Provider value = {{colors , addColor , removeColor }}>
            {children}
        </ColorContext.Provider>
    )
}

    export const useColors = () : ColorContextType => {
    const context = useContext(ColorContext);
    if (!context) {
        throw new Error("useColor must be used within a ColorContextProvider");
        }
    return context;
    }