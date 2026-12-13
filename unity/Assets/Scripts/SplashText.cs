using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using TMPro;
public class SplashText : MonoBehaviour
{
    public TMP_Text text;
    public string[] splashes;
    // Start is called before the first frame update
    void Start()
    {
        RandomizeText();
    }

    // Update is called once per frame
    void Update()
    {
        
    }

    public void RandomizeText()
    {
        text.text = splashes[Random.Range(0, splashes.Length)];
    }    
}
