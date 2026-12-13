using System.Collections;
using System.Collections.Generic;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class IssuedAnDrop : MonoBehaviour
{
    public TMP_Dropdown dropDown;
    public TMP_Text issuedText;
    // Start is called before the first frame update
    void Start()
    {
        
    }

    // Update is called once per frame
    void Update()
    {
        //terrible code ik
        if(dropDown.value == 0)
        {
            issuedText.text = "Issued a";
        }

        if(dropDown.value == 1)
        {
            issuedText.text = "Issued an";
        }
    }
}
